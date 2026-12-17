import { Page, Locator } from 'playwright';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator("input[name='username']");
    this.passwordInput = page.locator("input[name='password']");
    this.loginButton = page.locator(".btn.btn-info.me-1");
    this.errorMessage = page.locator("div[class='text-center'] p");
  }

  async navigateToLogin(): Promise<void> {
    await this.openPath();
  }

  async login(username: string, password: string): Promise<void> {
    await this.waitAndFill(this.usernameInput, username);
    await this.waitAndFill(this.passwordInput, password);
    await this.waitAndClick(this.loginButton);
  }

  async getErrorMessageText(): Promise<string> {
    return this.getTrimmedText(this.errorMessage);
  }
}