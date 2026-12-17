import { Page, Locator } from 'playwright';
import { ENV } from '../config/env';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async openPath(path: string = ''): Promise<void> {
    const normalizedBase = ENV.baseUrl.replace(/\/+$/, '');
    const normalizedPath = path ? `/${path.replace(/^\/+/, '')}` : '';
    await this.page.goto(`${normalizedBase}${normalizedPath}`, {
      waitUntil: 'domcontentloaded'
    });
  }

  async waitAndFill(locator: Locator, value: string): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout: ENV.defaultTimeout });
    await locator.fill(value);
  }

  async waitAndClick(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout: ENV.defaultTimeout });
    await locator.click();
  }

  async getTrimmedText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible', timeout: ENV.defaultTimeout });
    const text = await locator.textContent();
    return (text ?? '').trim();
  }
}