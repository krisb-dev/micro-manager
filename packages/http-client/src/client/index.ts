import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from "axios";
import { ServiceConfig, RetryConfig } from "../types";

class HttpClient {
  private client: AxiosInstance;
  private retryConfig: RetryConfig;

  constructor(config: ServiceConfig & { retryConfig?: RetryConfig }) {
    this.client = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout || 10000,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.retryConfig = {
      retries: config.retries || 3,
      retryDelay: 1000,
      retryCondition: (error: AxiosError) => {
        return (
          !error.response ||
          (error.response.status >= 500 && error.response.status < 600)
        );
      },
      ...config.retryConfig,
    };

    this.setupInterceptors();
  }

  private setupInterceptors() {
    this.client.interceptors.request.use(
      (config) => {
        const token = process.env.SERVICE_TOKEN || process.env.JWT_TOKEN;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        config.headers["X-Request-ID"] = this.generateRequestId();

        if (process.env.NODE_ENV === "development") {
          console.log(
            `[HTTP] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`
          );
        }

        return config;
      },
      (error) => Promise.reject(error)
    );

    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const config = error.config as AxiosRequestConfig & {
          _retryCount?: number;
        };

        if (
          !config ||
          !this.shouldRetry(error) ||
          (config._retryCount || 0) >= this.retryConfig.retries
        ) {
          return Promise.reject(error);
        }

        config._retryCount = (config._retryCount || 0) + 1;

        await this.delay(this.retryConfig.retryDelay * config._retryCount);

        console.log(
          `[HTTP] Retrying request (${config._retryCount}/${this.retryConfig.retries}): ${config.url}`
        );

        return this.client.request(config);
      }
    );
  }

  private shouldRetry(error: AxiosError): boolean {
    return this.retryConfig.retryCondition
      ? this.retryConfig.retryCondition(error)
      : true;
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  }

  // HTTP Methods
  async get<T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.client.get<T>(url, config);
  }

  async post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.client.post<T>(url, data, config);
  }

  async put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.client.put<T>(url, data, config);
  }

  async patch<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.client.patch<T>(url, data, config);
  }

  async delete<T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.client.delete<T>(url, config);
  }

  getAxosInstance(): AxiosInstance {
    return this.client;
  }
}

export { HttpClient };
