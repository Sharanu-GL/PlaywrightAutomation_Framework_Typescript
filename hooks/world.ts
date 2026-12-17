import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from 'playwright';
import type { APIResponse } from 'playwright';
import { CustomerApiClient } from '../api/CustomerApiClient';
import { CustomerData } from '../pages/CustomerPage';

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  // Stores data created during one step so later steps can verify it
 // UI state
  createdCustomerName?: CustomerData;

  // API state
  apiClient?: CustomerApiClient;
  lastApiResponse?: APIResponse;
  authToken?: string;
  createdCustomer?: CustomerData;
  createdCustomerId?: string;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);