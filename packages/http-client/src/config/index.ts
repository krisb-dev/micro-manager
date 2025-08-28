import { ServiceUrls } from "../types";

export const DEFAULT_SERVICE_URLS: ServiceUrls = {
  auth: process.env.AUTH_SERVICE_URL || "http://localhost:3100/api/v1",
  projects: process.env.PROJECTS_SERVICE_URL || "http://localhost:3500/api/v1",
  tasks: process.env.TASKS_SERVICE_URL || "http://localhost:3600/api/v1",
  files: process.env.FILES_SERVICE_URL || "http://localhost:3200/api/v1",
  notifications:
    process.env.NOTIFICATIONS_SERVICE_URL || "http://localhost:3300/api/v1",
};

export const DEFAULT_CONFIG = {
  timeout: 10000,
  retries: 3,
  retryDelay: 1000,
};
