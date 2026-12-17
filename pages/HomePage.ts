import { Page, Locator } from 'playwright';
import { BasePage } from './BasePage';
import { LoginPage } from './LoginPage';

export class HomePage extends BasePage {
  private readonly loginPage: LoginPage;

  constructor(page: Page) {
    super(page);
    this.loginPage = new LoginPage(page);
  }

  async login(username: string, password: string): Promise<void> {
    await this.loginPage.navigateToLogin();
    await this.loginPage.login(username, password);
  }

  getMenuLink(linkName: string): Locator {
    return this.page.getByRole('link', { name: linkName, exact: true });
  }

  async clickMenuLink(linkName: string): Promise<void> {
    await this.waitAndClick(this.getMenuLink(linkName));
  }
}
