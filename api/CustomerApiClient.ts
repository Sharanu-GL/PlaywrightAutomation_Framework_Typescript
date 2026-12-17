import { request, APIRequestContext, APIResponse } from 'playwright';
import { ENV } from '../config/env';
import { CustomerData } from '../pages/CustomerPage';

export interface ApiExchangeLog {
  method: string;
  url: string;
  requestBody?: unknown;
  status: number;
  responseBody: string;
}

export class CustomerApiClient {
  private context?: APIRequestContext;
  private readonly exchanges: ApiExchangeLog[] = [];

  getRequestLogs(): readonly ApiExchangeLog[] {
    return this.exchanges;
  }

  private async getContext(token?: string): Promise<APIRequestContext> {
    if (this.context) {
      await this.context.dispose();
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    this.context = await request.newContext({
      baseURL: `${ENV.apiBaseUrl.replace(/\/+$/, '')}/`,
      extraHTTPHeaders: headers
    });

    return this.context;
  }

  async login(username: string, password: string): Promise<APIResponse> {
    const ctx = await this.getContext();
    const response = await ctx.post('v1/authenticate', {
      data: { username, password }
    });
    await this.recordExchange(response, 'POST', { username, password: '[REDACTED]' });
    return response;
  }

  async createCustomer(token: string, customer: CustomerData): Promise<APIResponse> {
    const ctx = await this.getContext(token);
    const requestBody = {
      customerName: customer.customerName,
      emailId: customer.email,
      location: customer.location,
      customerDescription: customer.description
    };
    const response = await ctx.post('v1/customers', { data: requestBody });
    await this.recordExchange(response, 'POST', requestBody);
    return response;
  }

  async getCustomerById(token: string, customerId: string): Promise<APIResponse> {
    const ctx = await this.getContext(token);
    const response = await ctx.get(`v1/customers/${encodeURIComponent(customerId)}`);
    await this.recordExchange(response, 'GET');
    return response;
  }

  async deleteCustomerById(token: string, customerId: string): Promise<APIResponse> {
    const ctx = await this.getContext(token);
    const response = await ctx.delete(`v1/customers/${encodeURIComponent(customerId)}`);
    await this.recordExchange(response, 'DELETE');
    return response;
  }

  private async recordExchange(
    response: APIResponse,
    method: string,
    requestBody?: unknown
  ): Promise<void> {
    const responseBody = response.url().endsWith('/authenticate')
      ? '[REDACTED: authentication token]'
      : await response.text();
    this.exchanges.push({
      method,
      url: response.url(),
      ...(requestBody === undefined ? {} : { requestBody }),
      status: response.status(),
      responseBody
    });
  }

  async dispose(): Promise<void> {
    if (this.context) {
      await this.context.dispose();
      this.context = undefined;
    }
  }
}