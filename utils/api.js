import axios from 'axios';
import { getToken } from './session';

// One shared client: base URL and bearer token are applied here, not repeated per request.
export const apiClient = axios.create({
  // baseURL is set per request below: runtime config is unavailable at module load.
});

apiClient.interceptors.request.use((config) => {
  config.baseURL = useRuntimeConfig().public.apiBase;
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
