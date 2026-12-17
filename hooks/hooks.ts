import { Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from 'playwright';
import { CustomWorld } from './world';
import {ENV}  from '../config/env';

setDefaultTimeout(ENV.defaultTimeout);

Before({ tags: 'not @api' }, async function (this: CustomWorld) {
  this.browser = await chromium.launch({ headless: ENV.headless });
  this.context = await this.browser.newContext({
    viewport: { width: 1280, height: 720 }
  });
  this.page = await this.context.newPage();
});

After({ tags: 'not @api' }, async function (this: CustomWorld, scenario) {
  const isUiScenario = scenario.pickle.tags.some(tag => tag.name === '@ui');
  if (isUiScenario && scenario.result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    this.attach(screenshot, 'image/png');
  }

  await this.page?.close();
  await this.context?.close();
  await this.browser?.close();
});

After({ tags: '@api' }, async function (this: CustomWorld) {
  const exchanges = this.apiClient?.getRequestLogs();
  if (exchanges?.length) {
    this.attach(JSON.stringify(exchanges, null, 2), 'application/json');
  }
  await this.apiClient?.dispose();
});