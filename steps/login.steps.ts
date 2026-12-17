import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from "../hooks/world";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { expect } from '@playwright/test';

Given('I am on the login page', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.navigateToLogin();
});

When('I log in using {string} and {string} credentials', async function (
  this: CustomWorld,
  username: string,
  password: string
) {
  const loginPage = new LoginPage(this.page);
  await loginPage.login(username, password);
});

Then('I should be navigated to the dashboard', async function (this: CustomWorld) {
  await expect(this.page).not.toHaveURL(/login/i);
});

Then('I should see a login error message', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  const errorText = await loginPage.getErrorMessageText();
  expect(errorText.length).toBeGreaterThan(0);
});

Given('I am logged in as {string} and {string}', async function (
  this: CustomWorld,
  username: string,
  password: string
) {
  const homePage = new HomePage(this.page);
  await homePage.login(username, password);
});