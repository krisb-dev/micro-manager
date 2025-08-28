export interface ServiceConfig {
  baseURL: string;
  timeout?: number;
  retries?: number;
}

export interface ServiceUrls {
  auth: string;
  projects: string;
  tasks: string;
  files: string;
  notifications: string;
}

export interface HttpClientConfig {
  timeout?: number;
  retries?: number;
  services?: Partial<ServiceUrls>;
}

export interface RetryConfig {
  retries: number;
  retryDelay: number;
  retryCondition?: (error: any) => boolean;
}
