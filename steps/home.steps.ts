import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../hooks/world';
import { HomePage } from '../pages/HomePage';
import { ENV } from '../config/env';

Then(
  'the {string} navigation menu link should be visible and navigable to {string}',
  async function (this: CustomWorld, linkName: string, expectedPath: string) {
    const homePage = new HomePage(this.page);
    const link = homePage.getMenuLink(linkName);

    await expect(link).toBeVisible();
    await expect(link).toBeEnabled();
    await homePage.clickMenuLink(linkName);
    await expect(this.page).toHaveURL(new URL(expectedPath, ENV.baseUrl).toString());
  }
);
