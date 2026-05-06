import axios from 'axios';
import { getToken } from './session';

// One shared client: base URL and bearer token are applied here, not repeated per request.
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_REACT_APP_API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
