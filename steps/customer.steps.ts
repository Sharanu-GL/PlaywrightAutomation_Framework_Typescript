import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../hooks/world';
import { CustomerPage, CustomerData } from '../pages/CustomerPage';

When('I navigate to the customers section', async function (this: CustomWorld) {
  const customerPage = new CustomerPage(this.page);
  await customerPage.openCustomersSection();
});

When('I open the add customer form', async function (this: CustomWorld) {
  const customerPage = new CustomerPage(this.page);
  await customerPage.clickAddCustomer();
});

When(
  'I create a new customer with name {string}, email {string}, description {string}, and location {string}',
  async function (
    this: CustomWorld,
    customerName: string,
    email: string,
    description: string,
    location: string
  ) {
    const customerPage = new CustomerPage(this.page);
    const uniqueId = Date.now().toString(36);
    const [emailLocalPart, emailDomain] = email.split('@');
    if (!emailLocalPart || !emailDomain) {
      throw new Error(`Customer email "${email}" must be a valid email address.`);
    }

    const namePrefix = customerName.slice(0, 13 - uniqueId.length);
    const uniqueCustomer: CustomerData = {
      customerName: `${namePrefix}_${uniqueId}`,
      description,
      location,
      email: `${emailLocalPart}_${uniqueId}@${emailDomain}`
    };

    this.createdCustomerName = uniqueCustomer;
    await customerPage.createCustomer(uniqueCustomer);
  }
);

When('I delete the created customer', async function (this: CustomWorld) {
  if (!this.createdCustomerName) {
    throw new Error('No created customer found in CustomWorld context.');
  }

  const customerPage = new CustomerPage(this.page);
  await customerPage.deleteCustomer(this.createdCustomerName.customerName);
});

Then('I should see the created customer in the customer display table', async function (this: CustomWorld) {
  if (!this.createdCustomerName) {
    throw new Error('No created customer found in CustomWorld context.');
  }

  const customerPage = new CustomerPage(this.page);
  await expect(this.page.getByText("Display Customers")).toBeVisible();
  const row = customerPage.getCustomerRowByName(this.createdCustomerName.customerName);
  await expect(row).toBeVisible();
  await expect(row).toContainText(this.createdCustomerName.email);
  await expect(row).toContainText(this.createdCustomerName.description);
  await expect(row).toContainText(this.createdCustomerName.location);
});

Then('the created customer should no longer appear in the customer display table', async function (this: CustomWorld) {
  if (!this.createdCustomerName) {
    throw new Error('No created customer found in CustomWorld context.');
  }

  const customerPage = new CustomerPage(this.page);
  await expect(customerPage.getCustomerRowByName(this.createdCustomerName.customerName)).toHaveCount(0);
});

Then('the customer form field {string} should be visible', async function (
  this: CustomWorld,
  fieldPlaceholder: string
) {
  const customerPage = new CustomerPage(this.page);
  await expect(customerPage.getCustomerFormFieldByPlaceholder(fieldPlaceholder)).toBeVisible();
});