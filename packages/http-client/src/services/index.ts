import { HttpClient } from "../client";
import { DEFAULT_SERVICE_URLS } from "../config";

export const createServiceClients = () => {
  return {
    auth: new HttpClient({
      baseURL: DEFAULT_SERVICE_URLS.auth,
      timeout: 10000,
      retries: 3,
    }),
    projects: new HttpClient({
      baseURL: DEFAULT_SERVICE_URLS.projects,
      timeout: 10000,
      retries: 3,
    }),
    tasks: new HttpClient({
      baseURL: DEFAULT_SERVICE_URLS.tasks,
      timeout: 10000,
      retries: 3,
    }),
    files: new HttpClient({
      baseURL: DEFAULT_SERVICE_URLS.files,
      timeout: 15000,
      retries: 3,
    }),
    notifications: new HttpClient({
      baseURL: DEFAULT_SERVICE_URLS.notifications,
      timeout: 5000,
      retries: 3,
    }),
  };
};

let serviceClients: ReturnType<typeof createServiceClients> | null = null;

export const getServiceClients = () => {
  if (!serviceClients) {
    serviceClients = createServiceClients();
  }

  return serviceClients;
};

export const authClient = () => getServiceClients().auth;
export const projectsClient = () => getServiceClients().projects;
export const tasksClient = () => getServiceClients().tasks;
export const filesClient = () => getServiceClients().files;
export const notificationsClient = () => getServiceClients().notifications;
