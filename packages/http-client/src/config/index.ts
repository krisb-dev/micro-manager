import { ServiceUrls } from "../types";

export const DEFAULT_SERVICE_URLS: ServiceUrls = {
  auth: process.env.AUTH_SERVICE_URL || "http://localhost:3001",
  projects: process.env.PROJECTS_SERVICE_URL || "http://localhost:3002",
  tasks: process.env.TASKS_SERVICE_URL || "http://localhost:3003",
  files: process.env.FILES_SERVICE_URL || "http://localhost:3004",
  notifications:
    process.env.NOTIFICATIONS_SERVICE_URL || "http://localhost:3005",
};

export const DEFAULT_CONFIG = {
  timeout: 10000,
  retries: 3,
  retryDelay: 1000,
};
