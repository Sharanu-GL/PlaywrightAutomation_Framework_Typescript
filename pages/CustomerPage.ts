import { Page, Locator, Dialog } from 'playwright';
import { BasePage } from './BasePage';

export interface CustomerData {
  customerName: string;
  email: string;
  description: string;
  location: string;
}

export class CustomerPage extends BasePage {
  private readonly customersMenuLink: Locator;
  private readonly addCustomerButton: Locator;
  private readonly customerNameInput: Locator;
  private readonly emailInput: Locator;
  private readonly descriptionInput: Locator;
  private readonly locationInput: Locator;
  private readonly saveCustomerButton: Locator;
  //private readonly searchCustomerInput: Locator;

  constructor(page: Page) {
    super(page);
    this.customersMenuLink = page.locator("//a[normalize-space()='Customers']");
    this.addCustomerButton = page.locator("//a[normalize-space()='Add Customer']");
    this.customerNameInput = page.locator("input[placeholder='Enter Customer Name']");
    this.emailInput = page.locator("//input[@placeholder='Enter EmailId']");
    this.descriptionInput = page.locator("//input[@placeholder='Enter Description']");
    this.locationInput = page.locator("//input[@placeholder='Enter Location']");
    this.saveCustomerButton = page.getByRole('button',{name:'Save'})
    //this.saveCustomerButton = page.locator("//button[normalize-space()='Save']");
    //this.searchCustomerInput = page.locator("//td[text()='autocust_01']");
  }

  async openCustomersSection(): Promise<void> {
    await this.waitAndClick(this.customersMenuLink);
  }

  async clickAddCustomer(): Promise<void> {
    await this.waitAndClick(this.addCustomerButton);
  }

  getCustomerFormFieldByPlaceholder(placeholder: string): Locator {
    return this.page.getByPlaceholder(placeholder, { exact: true });
  }

  async fillCustomerForm(customer: CustomerData): Promise<void> {
    await this.waitAndFill(this.customerNameInput, customer.customerName);
    await this.waitAndFill(this.emailInput, customer.email);
    await this.waitAndFill(this.descriptionInput, customer.description);
    await this.waitAndFill(this.locationInput, customer.location);
  }

  async saveCustomer(): Promise<void> {
    await this.waitAndClick(this.saveCustomerButton);
  }

  async createCustomer(customer: CustomerData): Promise<void> {
    await this.clickAddCustomer();
    await this.fillCustomerForm(customer);
    await this.saveCustomer();
  }

  async deleteCustomer(customerName: string): Promise<void> {
    const row = this.getCustomerRowByName(customerName);
    const deleteAction = row
      .getByRole('button', { name: /delete/i })
      .or(row.getByRole('link', { name: /delete/i }))
      .first();
    let dialogAcceptance: Promise<void> | undefined;
    const acceptDialog = (dialog: Dialog): void => {
      dialogAcceptance = dialog.accept();
    };

    this.page.on('dialog', acceptDialog);
    try {
      await this.waitAndClick(deleteAction);
      if (dialogAcceptance) {
        await dialogAcceptance;
      }
    } finally {
      this.page.off('dialog', acceptDialog);
    }
  }

  // async searchCustomer(customerName: string): Promise<void> {
  //   await this.waitAndFill(this.searchCustomerInput, customerName);
  // }

  getCustomerRowByName(customerName: string): Locator {
    return this.page.locator("table.table tbody tr").filter({
  hasText: customerName
}).first();
  }
}