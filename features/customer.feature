@ui
Feature: Customer Management

  Background:
    Given I am logged in as "pgudi" and "pgudi"

  @smoke
  Scenario Outline: Create a customer and verify it in the customer display table
    When I navigate to the customers section
    And I create a new customer with name "<customerName>", email "<email>", description "<description>", and location "<location>"
    Then I should see the created customer in the customer display table
    And I delete the created customer
    Then the created customer should no longer appear in the customer display table

    Examples:
      | customerName | email        | description         | location  |
      | Rahul        | rahul@sg.com | Development Purpose | Bengaluru |
      | Anita        | anita@sg.com | Testing Purpose     | Mumbai    |

  @regression
  Scenario Outline: Delete a customer and verify it is removed from the table
    When I navigate to the customers section
    And I create a new customer with name "<customerName>", email "<email>", description "<description>", and location "<location>"
    And I delete the created customer
    Then the created customer should no longer appear in the customer display table

    Examples:
      | customerName | email        | description         | location  |
      | Rahul        | rahul@sg.com | Development Purpose | Bengaluru |
      | Anita        | anita@sg.com | Testing Purpose     | Mumbai    |

  @regression
  Scenario Outline: Verify the customer creation form is displayed
    When I navigate to the customers section
    And I open the add customer form
    Then the customer form field "<fieldPlaceholder>" should be visible

    Examples:
      | fieldPlaceholder    |
      | Enter Customer Name |
      | Enter EmailId       |
      | Enter Description   |
      | Enter Location      |
